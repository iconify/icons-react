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
		"content": `<style>.gmjb-qfqk {
  fill: var(--svg-color--fff, #fff);
  d: path("m21.8 20.9l-1.41 6.53h-.69l-1.02-4.77q-.07-.3-.08-.66h-.02q-.02.33-.09.65l-1.03 4.78h-.68l-1.46-6.53h.64l1.07 5.01q.06.32.08.66h.02q.01-.24.1-.66l1.1-5h.57l1.06 5.04q.05.26.08.6h.01q.02-.23.1-.62l1.02-5.03zm1.81 0v.66h-.49v5.22h.5v.65h-1.57v-.65h.49v-5.22h-.49v-.66zm3.77.7h-1.44v5.83h-.58V21.6h-1.44v-.7h3.46z");
}

.i2mkv3b6g {
  fill: var(--svg-color--12515c, #12515c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.sg2-fxb3f {
  fill: var(--svg-color--12515c, #12515c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.vyp5g5ker {
  fill: var(--svg-color--2194a8, #2194a8);
  d: path("M22.3 10.97v.1a2.11 2.11 0 1 1-4.23 0v-.1h-7.1V29.4H29.4V10.97z");
}
</style><path class="i2mkv3b6g"/><path class="sg2-fxb3f"/><path class="vyp5g5ker"/><path class="gmjb-qfqk"/>`,
		"fallback": "vscode-icons:folder-type-wit-opened",
	});
}

export default Component;
