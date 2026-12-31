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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dp31whb_n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.749 14H15a3 3 0 0 0-2.611 4.488c.17.299.175.666.012.969a1 1 0 0 1-.816.524A8.999 8.999 0 0 1 5.258 4.07a9 9 0 0 1 10.564-.669a9.005 9.005 0 0 1 3.895 9.848a1 1 0 0 1-.968.751");
}

.z_76h-bne {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm9 8h-6a1 1 0 0 1 0-2h6a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="dp31whb_n"/><path class="z_76h-bne"/></g>`,
		"fallback": "coolicons:clock-minus-bulk-round",
	});
}

export default Component;
