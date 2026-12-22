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

.krbpgk_5m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 20h-8a1 1 0 0 1-.707-.293l-6-6a2.414 2.414 0 0 1 0-3.414l6-6A1 1 0 0 1 11 4h8c.203-.001.402.047.582.14c.712.371.835 1.242.549 1.932a2 2 0 0 1-.424.635l-5 5a.414.414 0 0 0 0 .586l5 5c.182.182.326.398.424.635c.286.69.163 1.561-.549 1.932c-.18.093-.379.141-.582.14");
}

.vjw4158qr {
  d: path("M11 20a1 1 0 0 1-.707-.293l-6-6a2.414 2.414 0 0 1 0-3.414l6-6A1 1 0 0 1 11 4h8c.203-.001.402.047.582.14c.712.371.835 1.242.549 1.932a2 2 0 0 1-.424.635l-5 5a.414.414 0 0 0 0 .586l5 5c.182.182.326.398.424.635c.286.69.163 1.561-.549 1.932c-.18.093-.379.141-.582.14Zm6.586-2l-4.293-4.293a2.414 2.414 0 0 1 0-3.414L17.586 6h-6.172l-5.707 5.707a.414.414 0 0 0 0 .586L11.414 18Z");
}
</style><g class="cuyn6tgcc"><path class="krbpgk_5m"/><path class="vjw4158qr"/></g>`,
		"fallback": "coolicons:arrow-badge-left-bulk",
	});
}

export default Component;
