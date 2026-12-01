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
		"content": `<style>.ifry92bru {
  fill: var(--svg-color--00007f, #00007f);
  d: path("M20.32 11.9a.7.7 0 0 0-.43.17l-5.7 4.74a1 1 0 0 1-.71.25H9.8a.9.9 0 0 0-.91.9v5.88a.9.9 0 0 0 .9.9h3.68a1 1 0 0 1 .72.24l5.7 4.74c.39.33.8.17.8-.22V12.3a.37.37 0 0 0-.35-.4Zm7.33 1.73l-1.34 1.34a11 11 0 0 1 0 11.88l1.34 1.34a12.9 12.9 0 0 0 0-14.57m-3.25 3.24l-1.32 1.33a4.5 4.5 0 0 1 0 5.43l1.32 1.31a6.4 6.4 0 0 0 0-8.07");
}

.uds6zz2lw {
  fill: var(--svg-color--7b7bdb, #7b7bdb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.w5fyddcwb {
  fill: var(--svg-color--7b7bdb, #7b7bdb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="w5fyddcwb"/><path class="uds6zz2lw"/><path class="ifry92bru"/>`,
		"fallback": "vscode-icons:folder-type-audio-opened",
	});
}

export default Component;
