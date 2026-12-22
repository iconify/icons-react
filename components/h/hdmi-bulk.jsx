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

.eu-ckpb7k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 6a3 3 0 0 1 3 3v1.697c.003.395-.115.782-.336 1.11l-3.535 5.302a2 2 0 0 1-1.664.891h-8.93a2 2 0 0 1-1.664-.891l-3.535-5.302A1.96 1.96 0 0 1 2 10.697V9a3 3 0 0 1 3-3Z");
}

.f-8ytsblx {
  d: path("M8 10h8a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="eu-ckpb7k"/><path class="f-8ytsblx"/></g>`,
		"fallback": "coolicons:hdmi-bulk",
	});
}

export default Component;
