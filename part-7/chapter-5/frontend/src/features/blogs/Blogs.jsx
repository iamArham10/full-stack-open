import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

function Blogs({ blogs }) {
    return (
        <>
            <h2>Blogs</h2>
            <TableContainer component={Paper} sx={{ borderRadius: 0 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Blog Title</TableCell>
                            <TableCell>Author</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {blogs.map((b) => (
                            <TableRow key={b.id} hover>
                                <TableCell>
                                    <Link to={`/blogs/${b.id}`}>{b.title}</Link>
                                </TableCell>
                                <TableCell sx={{ textTransform: "capitalize" }}>
                                    {b.author}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}

export default React.memo(Blogs);
