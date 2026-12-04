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

.qle--ccpo {
  fill: var(--svg-color--873827, #873827);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 4.2h-8.2l1.1-2.1h7.1z");
}

.un41ezg7r {
  d: path("m21.25 10l-8.72 5v10l8.72 5l8.72-5V15zm7.06 14.04l-7.06 4.07l-7.06-4.07v-8.1l7.06-4.08l7.06 4.07z");
}

.ykhskpi_e {
  d: path("m17.76 16.59l-.01-.01l-2.46 2.46l5.98 5.98l2.47-2.46l3.52-3.52l-2.47-2.46v-.02h-7.04");
}
</style><path class="qle--ccpo"/><g class="f30of9brz"><path class="ykhskpi_e"/><path class="un41ezg7r"/></g>`,
		"fallback": "vscode-icons:folder-type-rubygems",
	});
}

export default Component;
