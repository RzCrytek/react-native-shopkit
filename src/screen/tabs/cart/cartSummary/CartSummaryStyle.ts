import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  itemTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  itemTitleText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  itemPriceText: {
    color: "green",
    fontSize: 18,
    fontWeight: "bold",
  },
  itemQuantityText: {
    fontSize: 16,
    color: "black",
  },
  itemQuantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  itemQuantity: {
    width: 50,
    height: 30,
    padding: 0,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "lightgray",
  },
  clearCartText: {
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "rgba(255, 0, 0, 0.1)",
    padding: 8,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 8,
  },
});
