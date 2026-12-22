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
		"content": `<style>.bj2a9pbik {
  d: path("m17.395 3.232l1.921 2.69l1.917 2.683a1.517 1.517 0 0 1-.96 2.372h-.002Q20.137 11 20 11h-.483l2.008 4.687A1.66 1.66 0 0 1 20 18h-2v3a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1h2.483l-2.402-5.606A.997.997 0 0 1 18 9h1.057l-1.372-1.921l-1.657-2.319l-1.196 1.795a1 1 0 0 1-.633.425l-.003.001a1 1 0 0 1-1.028-1.536l1.445-2.168a1.69 1.69 0 0 1 2.782-.045M7 21v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.yq_z8_b1i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.723 9.613l2.89-4.336a1.67 1.67 0 0 1 2.774 0l2.89 4.336c.258.386.329.866.192 1.309c-.138.443-.473.8-.904.972l1.882 3.764A1.618 1.618 0 0 1 12 18H4a1.616 1.616 0 0 1-1.447-2.342l1.882-3.764a1.54 1.54 0 0 1-.902-.968a1.55 1.55 0 0 1 .19-1.313");
}
</style><g class="cuyn6tgcc"><path class="yq_z8_b1i"/><path class="bj2a9pbik"/></g>`,
		"fallback": "coolicons:trees-bulk",
	});
}

export default Component;
