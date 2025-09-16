import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f9f9f9" },
    card: {
        backgroundColor: "#fff",
        padding: 15,
        margin: 10,
        borderRadius: 8,
        alignItems: "center",
        elevation: 2,
    },
    detailCard: {
        backgroundColor: "#fff",
        padding: 20,
        margin: 20,
        borderRadius: 10,
        alignItems: "center",
        elevation: 3,
    },
    image: { width: 100, height: 100, marginBottom: 10 },
    imageLarge: { width: 200, height: 200, marginBottom: 15 },
    name: { fontSize: 16, fontWeight: "600", marginBottom: 5 },
    price: { fontSize: 14, color: "#444", marginBottom: 10 },
    qtyContainer: { flexDirection: "row", alignItems: "center", marginTop: 10 },
    qtyBtn: { backgroundColor: "#eee", padding: 8, borderRadius: 5 },
    qtyText: { fontSize: 18, fontWeight: "bold" },
    qtyCount: { marginHorizontal: 15, fontSize: 16, fontWeight: "600" },
    emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#666" },
    summary: { padding: 20, borderTopWidth: 1, borderColor: "#ddd" },
    summaryText: { fontSize: 16, fontWeight: "500", marginVertical: 5 },
    successIcon: { fontSize: 40, marginBottom: 10 },
    searchBar: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        marginTop: 10
    },
});

export default styles