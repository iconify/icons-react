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
		"content": `<style>.fp15jqphj {
  fill: var(--svg-color--7f5324, #7f5324);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.qr_uuacqu {
  fill: var(--svg-color--c7c4c6, #c7c4c6);
  d: path("M18.63 17.04c-4.88.57-8.63 3.2-8.63 6.41c0 3.23 3.84 5.98 9.11 6.46v-1.9c-3.5-.44-6.07-2.33-6.07-4.57c0-2.11 2.34-3.93 5.59-4.48zm4.12 0c2 .25 3.81.82 5.32 1.72l1.51-.9l.42 4.38L24.24 21l1.63-.96a10 10 0 0 0-3.12-1.08z");
}

.ugee-w01d {
  fill: var(--svg-color--7f5324, #7f5324);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.w9r-rbzfv {
  fill: var(--svg-color--eb7c04, #eb7c04);
  d: path("m19.09 12.94l3.19-1.5v17.05l-3.19 1.5z");
}
</style><path class="fp15jqphj"/><path class="ugee-w01d"/><path class="qr_uuacqu"/><path class="w9r-rbzfv"/>`,
		"fallback": "vscode-icons:folder-type-openid-opened",
	});
}

export default Component;
