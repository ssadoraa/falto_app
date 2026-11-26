falto_app/
│
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── animations/
│
├── docs/
│   ├── prototype/
│   │   └── prototype.pdf
│   │
│   ├── architecture/
│   │   ├── architecture.md
│   │   └── database.md
│   │
│   └── README.md
│
├── src/
│   │
│   ├── app/                              # EXPO ROUTER
│   │   │
│   │   ├── _layout.tsx                   # Layout raiz
│   │   ├── index.tsx                     # Redirecionamento inicial
│   │   │
│   │   ├── (auth)/                       # Autenticação
│   │   │   ├── _layout.tsx
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   │
│   │   ├── (onboarding)/                 # Configuração inicial
│   │   │   ├── _layout.tsx
│   │   │   ├── create-household.tsx
│   │   │   └── join-household.tsx
│   │   │
│   │   ├── (main)/                       # Área autenticada
│   │   │   ├── _layout.tsx
│   │   │   │
│   │   │   ├── index.tsx                 # Minhas listas
│   │   │   │
│   │   │   ├── lists/
│   │   │   │   ├── [id].tsx              # Visualizar lista
│   │   │   │   ├── create.tsx            # Criar lista
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── finish.tsx        # Finalizar lista
│   │   │   │   │   └── history.tsx       # Histórico/detalhes
│   │   │   │
│   │   │   ├── households/
│   │   │   │   ├── index.tsx             # Minhas casas
│   │   │   │   └── [id].tsx              # Detalhes da casa
│   │   │   │
│   │   │   └── settings/
│   │   │       └── index.tsx             # Ajustes
│   │   │
│   │   ├── (modals)/                     # Telas modais
│   │   │   ├── _layout.tsx
│   │   │   └── add-item.tsx
│   │   │
│   │   └── camera/                       # Fluxos de câmera
│   │       ├── barcode.tsx
│   │       └── recognize.tsx
│   │
│   │
│   ├── features/                         # FUNCIONALIDADES
│   │   │
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── screens/
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   └── RegisterScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   ├── services/
│   │   │   │   └── authService.ts
│   │   │   └── types/
│   │   │       └── auth.types.ts
│   │   │
│   │   ├── households/
│   │   │   ├── components/
│   │   │   │   ├── HouseholdCard.tsx
│   │   │   │   ├── HouseholdMemberCard.tsx
│   │   │   │   └── InviteCodeCard.tsx
│   │   │   ├── screens/
│   │   │   │   ├── CreateHouseholdScreen.tsx
│   │   │   │   ├── JoinHouseholdScreen.tsx
│   │   │   │   ├── HouseholdsScreen.tsx
│   │   │   │   └── HouseholdDetailsScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useHouseholds.ts
│   │   │   │   └── useHouseholdMembers.ts
│   │   │   ├── services/
│   │   │   │   └── householdService.ts
│   │   │   └── types/
│   │   │       └── household.types.ts
│   │   │
│   │   ├── shopping-lists/
│   │   │   ├── components/
│   │   │   │   ├── ShoppingListCard.tsx
│   │   │   │   ├── ShoppingListHeader.tsx
│   │   │   │   ├── ShoppingItemCard.tsx
│   │   │   │   ├── ShoppingItemModal.tsx
│   │   │   │   ├── ListProgress.tsx
│   │   │   │   └── EmptyList.tsx
│   │   │   ├── screens/
│   │   │   │   ├── ListsScreen.tsx
│   │   │   │   ├── ShoppingListScreen.tsx
│   │   │   │   ├── CreateListScreen.tsx
│   │   │   │   ├── FinishListScreen.tsx
│   │   │   │   └── ArchivedListScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useShoppingLists.ts
│   │   │   │   ├── useShoppingList.ts
│   │   │   │   └── useShoppingListItems.ts
│   │   │   ├── services/
│   │   │   │   ├── shoppingListService.ts
│   │   │   │   └── shoppingListRealtime.ts
│   │   │   └── types/
│   │   │       └── shoppingList.types.ts
│   │   │
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   ├── ProductCard.tsx
│   │   │   │   ├── ProductSearch.tsx
│   │   │   │   └── ProductSuggestions.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useProducts.ts
│   │   │   ├── services/
│   │   │   │   └── productService.ts
│   │   │   └── types/
│   │   │       └── product.types.ts
│   │   │
│   │   ├── barcode/
│   │   │   ├── components/
│   │   │   │   ├── BarcodeScanner.tsx
│   │   │   │   └── BarcodeResult.tsx
│   │   │   ├── screens/
│   │   │   │   └── BarcodeScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useBarcodeScanner.ts
│   │   │   ├── services/
│   │   │   │   └── barcodeService.ts
│   │   │   └── types/
│   │   │       └── barcode.types.ts
│   │   │
│   │   ├── camera-ai/
│   │   │   ├── components/
│   │   │   │   ├── CameraPreview.tsx
│   │   │   │   └── RecognitionResult.tsx
│   │   │   ├── screens/
│   │   │   │   └── CameraRecognitionScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useProductRecognition.ts
│   │   │   ├── services/
│   │   │   │   └── recognitionService.ts
│   │   │   └── types/
│   │   │       └── recognition.types.ts
│   │   │
│   │   └── settings/
│   │       ├── components/
│   │       │   ├── SettingsOption.tsx
│   │       │   └── ProfileCard.tsx
│   │       ├── screens/
│   │       │   └── SettingsScreen.tsx
│   │       ├── hooks/
│   │       │   └── useSettings.ts
│   │       └── services/
│   │           └── settingsService.ts
│   │
│   │
│   ├── shared/                           # RECURSOS COMPARTILHADOS
│   │   │
│   │   ├── components/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Loading.tsx
│   │   │   ├── ScreenContainer.tsx
│   │   │   └── Divider.tsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   └── useNetworkStatus.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── formatDate.ts
│   │   │   ├── formatQuantity.ts
│   │   │   └── validators.ts
│   │   │
│   │   ├── constants/
│   │   │   ├── units.ts
│   │   │   └── routes.ts
│   │   │
│   │   └── types/
│   │       └── common.types.ts
│   │
│   │
│   ├── services/                         # INFRAESTRUTURA
│   │   │
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── database.types.ts
│   │   │
│   │   ├── storage/
│   │   │   └── localDatabase.ts
│   │   │
│   │   └── sync/
│   │       ├── syncService.ts
│   │       └── syncQueue.ts
│   │
│   │
│   ├── providers/
│   │   ├── AuthProvider.tsx
│   │   ├── HouseholdProvider.tsx
│   │   └── QueryProvider.tsx
│   │
│   │
│   ├── theme/
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   ├── radius.ts
│   │   └── index.ts
│   │
│   │
│   └── config/
│       └── env.ts
│
│
├── supabase/                             # BACKEND SUPABASE
│   ├── migrations/
│   │   ├── 001_create_profiles.sql
│   │   ├── 002_create_households.sql
│   │   ├── 003_create_household_members.sql
│   │   ├── 004_create_household_invites.sql
│   │   ├── 005_create_shopping_lists.sql
│   │   ├── 006_create_products.sql
│   │   └── 007_create_shopping_list_items.sql
│   │
│   ├── functions/
│   │   └── recognize-product/
│   │       └── index.ts
│   │
│   └── config.toml
│
│
├── .env
├── .env.example
├── .gitignore
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── LICENSE