import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ds27vjbyp {
  fill: var(--svg-color--29abe2, #29abe2);
  d: path("M12.57 21.75a5 5 0 0 1-1.43 1.73a3.4 3.4 0 0 1-1.97.6a3.5 3.5 0 0 1-3.04-1.53a8.3 8.3 0 0 1-1.1-4.75V9.5h3.72v8.3a7 7 0 0 0 .38 2.65a1.3 1.3 0 0 0 1.18.74a3 3 0 0 0 1.14-.25a2.4 2.4 0 0 0 .84-.72V9.5h3.75v14.32H13Zm17.24-4.74a9.3 9.3 0 0 1-1.26 5.14A4 4 0 0 1 25 24.13a3.5 3.5 0 0 1-1.61-.4a3.5 3.5 0 0 1-1.22-1.07v6.66h-3.73V9.49h3.45l.16 1.48a4 4 0 0 1 1.26-1.29A3 3 0 0 1 25 9.23a4 4 0 0 1 3.57 2.06a10.3 10.3 0 0 1 1.23 5.44Zm-3.73-.28a9 9 0 0 0-.5-3.3a1.7 1.7 0 0 0-1.56-1.27a2 2 0 0 0-1.1.33a2 2 0 0 0-.74.9v6.76a2 2 0 0 0 .74.76a2 2 0 0 0 1.1.27a1.6 1.6 0 0 0 1.58-1.1a8 8 0 0 0 .48-3.07Z");
}

.nzkhlhb7j {
  fill: var(--svg-color--0071bc, #0071bc);
  d: path("M8.76 9.51h-1.5L5.03 16.1v1.7a8.3 8.3 0 0 0 1.1 4.8a4 4 0 0 0 .52.6l2.11-6.23Z");
}

.qcxrzix5f {
  d: path("M6.14 24.72H2.12l7.56-22.4h4.01Z");
}
</style><path class="qcxrzix5f"/><path class="ds27vjbyp"/><path class="nzkhlhb7j"/>`,
		"fallback": "vscode-icons:file-type-slashup",
	});
}

export default Component;
