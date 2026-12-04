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
		"content": `<style>.f30of9brz {
  fill: var(--svg-color--f74c27, #f74c27);
}

.h3dpybcub {
  d: path("M16 2L3.79 9v14L16 30l12.21-7V9zm9.88 19.66L16 27.36l-9.88-5.7V10.31L16 4.6l9.88 5.7z");
}

.my46d5e6r {
  d: path("m11.12 11.22l-.02-.01l-3.45 3.45l8.38 8.37l3.45-3.44l4.94-4.93l-3.46-3.45v-.02H11.1");
}
</style><g class="f30of9brz"><path class="my46d5e6r"/><path class="h3dpybcub"/></g>`,
		"fallback": "vscode-icons:file-type-rubygems",
	});
}

export default Component;
