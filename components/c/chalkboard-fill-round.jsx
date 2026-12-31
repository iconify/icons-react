import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.nbmor6y4u {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v3.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479l-5 5a3 3 0 0 0-.481.626a1 1 0 0 1-.865.499H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m2.944 7.004c.025.107.035.218.043.328c.014.222.013.446.013.668c0 .565-.004 1.149.176 1.691c.277.831.947 1.309 1.824 1.309c.51 0 .995-.173 1.373-.518c.271-.247.467-.557.658-.866c.199-.323.407-.639.676-.909a.999.999 0 1 0-1.414-1.414a5.6 5.6 0 0 0-.583.69a10 10 0 0 0-.38.581c-.087.14-.171.288-.278.413c-.065-.301-.052-.672-.052-.977c0-.565.004-1.149-.176-1.691C11.547 7.478 10.877 7 10 7c-.953 0-1.704.53-2.281 1.25q-.897 1.121-1.668 3.434a1.001 1.001 0 0 0 1.898.632q.657-1.973 1.332-2.816c.16-.2.393-.46.663-.496m3.349 9.289l5-5a1 1 0 0 1 1.414 0l2 2a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 0-1.414");
}
</style><path class="nbmor6y4u"/>`,
		"fallback": "coolicons:chalkboard-fill-round",
	});
}

export default Component;
