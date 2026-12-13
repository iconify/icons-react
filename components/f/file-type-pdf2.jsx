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
		"content": `<style>.cxn1lq5lm {
  fill: var(--svg-color--dd2025, #dd2025);
  d: path("M22.47 10.21H2.4V3.38h20.07z");
}

.gw8gsac1g {
  fill: var(--svg-color--909090, #909090);
  d: path("m24.1 2.1l5.56 5.77v22.06H8.9V30h20.84V7.95z");
}

.mbandt1xo {
  fill: var(--svg-color--f4f4f4, #f4f4f4);
  d: path("M24.03 2v5.87h5.63z");
}

.n1mjunbsu {
  fill: var(--svg-color--fff, #fff);
}

.ntittjpip {
  fill: var(--svg-color--464648, #464648);
}

.pa84e9b0h {
  fill: var(--svg-color--dd2025, #dd2025);
  d: path("M21.78 20.26s3.19-.58 3.19.5s-1.98.65-3.19-.5m-2.36.07a8 8 0 0 0-1.47.5l.4-.9c.4-.9.82-2.13.82-2.13a14 14 0 0 0 1.65 2.25a13 13 0 0 0-1.4.3Zm-1.26-6.5c0-.95.3-1.2.55-1.2s.5.11.51.94A11 11 0 0 1 18.7 16a4.4 4.4 0 0 1-.54-2.16Zm-4.65 10.52c-.98-.58 2.05-2.38 2.6-2.44c0 0-1.6 3.06-2.6 2.44M25.9 20.9c-.01-.1-.1-1.21-2.07-1.16a14 14 0 0 0-2.45.17a13 13 0 0 1-2.02-2.65a12 12 0 0 0 .63-3.1c-.03-1.2-.32-1.9-1.24-1.88s-1.05.8-.93 2a9 9 0 0 0 .66 2.35s-.42 1.32-.98 2.64s-.95 2-.95 2a10 10 0 0 0-2.72 1.4c-.83.77-1.16 1.36-.73 1.95c.37.5 1.68.62 2.85-.91a23 23 0 0 0 1.7-2.5s1.79-.49 2.34-.62s1.23-.24 1.23-.24s1.63 1.64 3.2 1.58s1.5-.94 1.48-1.03");
}

.qkylvybde {
  d: path("M9 4.46H7.67v4.8H8.7V7.64l.23.01a2 2 0 0 0 .65-.12a1.4 1.4 0 0 0 .48-.29a1 1 0 0 0 .34-.45a2 2 0 0 0 .1-.9a2 2 0 0 0-.1-.65a1.2 1.2 0 0 0-.7-.65a2 2 0 0 0-.4-.1l-.33-.03m-.2 2.3H8.7v-1.5h.2a.6.6 0 0 1 .46.2a1 1 0 0 1 .18.55c0 .24 0 .47-.22.62a1 1 0 0 1-.52.12m3.67-2.3h-1.31v4.81h.9a3 3 0 0 0 1.04-.17a2 2 0 0 0 .68-.5a2 2 0 0 0 .37-.74a4 4 0 0 0 .12-.95a4 4 0 0 0-.09-1.13a2 2 0 0 0-.4-.73a2 2 0 0 0-.53-.4a2 2 0 0 0-.55-.18zm-.2 3.94h-.08V5.32a1 1 0 0 1 .61.1a1 1 0 0 1 .32.4a1 1 0 0 1 .15.53v.55a3 3 0 0 1-.03.5a2 2 0 0 1-.17.5a1 1 0 0 1-.36.37a.7.7 0 0 1-.42.1m5.08-3.91h-2.43v4.8h1.02v-1.9h1.3v-.9h-1.3V5.35h1.4v-.9");
}

.u3j4e8byu {
  fill: var(--svg-color--909090, #909090);
  d: path("M23.95 2.1v5.85h5.64z");
}

.xlrvjqm4g {
  fill: var(--svg-color--7a7b7c, #7a7b7c);
  d: path("M8.65 3.5H2.26v6.83h20.1V3.5z");
}

.zsqke0aat {
  fill: var(--svg-color--f4f4f4, #f4f4f4);
  d: path("M24.03 2H8.81v27.93h20.85V7.87z");
}
</style><path class="gw8gsac1g"/><path class="zsqke0aat"/><path class="xlrvjqm4g"/><path class="cxn1lq5lm"/><use x=".08" y=".08" href="#SVG6Y13zcUp" class="ntittjpip"/><path class="pa84e9b0h"/><path class="u3j4e8byu"/><path class="mbandt1xo"/><g class="n1mjunbsu"><path id="SVG6Y13zcUp" class="qkylvybde"/></g>`,
		"fallback": "vscode-icons:file-type-pdf2",
	});
}

export default Component;
