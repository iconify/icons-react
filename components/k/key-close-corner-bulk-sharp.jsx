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
		"content": `<style>.atb2icbyp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.957 9.793a4.535 4.535 0 1 1-6.415 6.414a4.535 4.535 0 1 1 6.415-6.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.lq45tz-dc {
  d: path("m14.793 3.543l1.25-1.25a.999.999 0 1 1 1.414 1.414l-.543.543l1.793 1.793a1 1 0 0 1-1.363 1.462a.999.999 0 0 1-1.462 1.363l-1.793-1.793l-4.132 4.132a.999.999 0 1 1-1.414-1.414ZM18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="atb2icbyp"/><path class="lq45tz-dc"/></g>`,
		"fallback": "coolicons:key-close-corner-bulk-sharp",
	});
}

export default Component;
