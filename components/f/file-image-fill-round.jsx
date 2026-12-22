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
		"content": `<style>.se_s3wwjw {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v8q0 .279-.03.556l-3.263-3.263a3.83 3.83 0 0 0-5.414 0l-1 1a.414.414 0 0 1-.586 0a2.41 2.41 0 0 0-3.414 0L4.03 17.556Q4 17.279 4 17V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM18 9l-5-5v3a2 2 0 0 0 2 2ZM7 10a2 2 0 1 0 3.999.001A2 2 0 0 0 7 10m12.239 9.654A5 5 0 0 1 15 22H9a4.99 4.99 0 0 1-4.239-2.346l2.946-2.947a.414.414 0 0 1 .586 0a2.41 2.41 0 0 0 3.414 0l1-1a1.83 1.83 0 0 1 2.586 0Z");
}
</style><path class="se_s3wwjw"/>`,
		"fallback": "coolicons:file-image-fill-round",
	});
}

export default Component;
