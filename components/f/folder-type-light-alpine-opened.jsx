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
		"content": `<style>.ch3yi3b2h {
  fill: var(--svg-color--0d597f, #0d597f);
  d: path("M16.53 23v-2.2l-1.59 1.59l.49.3q.23.11.42.18q.2.07.37.1c.17.03.22.03.31.03m8.14-.18l.18.1l.2.06q.13.03.3.03q.14 0 .31-.03t.38-.1t.43-.19t.5-.3l-1.22-1.18l-4-4.02l-1.77 1.76l-2.37-2.45l-5.95 5.88q.26.18.5.3t.43.2l.37.1l.31.02q.17 0 .3-.03a1 1 0 0 0 .34-.13l.04-.03l2.7-2.69l.95-.92l2.66 2.66l.93.96l.18.1l.2.06l.3.03q.15 0 .32-.03t.37-.1t.43-.2q.24-.11.5-.3l-2.14-2.08l.4-.4l1.84 1.85zm-.02-11.1l5.25 9.09l-5.25 9.09h-10.5L8.9 20.81l5.25-9.09z");
}

.gnzw7-03u {
  fill: var(--svg-color--7abfdc, #7abfdc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.nxpo6w7bf {
  fill: var(--svg-color--7abfdc, #7abfdc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q-5ezqepj {
  fill: var(--svg-color--0d587d, #0d587d);
  d: path("m21.43 20.4l-1.4-1.4l.1-.1l1.41 1.4z");
}

.u1riu6bue {
  fill: var(--svg-color--fff, #fff);
  d: path("M11.73 16.5h15.3V23h-15.3z");
}
</style><path class="gnzw7-03u"/><path class="nxpo6w7bf"/><path class="u1riu6bue"/><path class="ch3yi3b2h"/><path class="q-5ezqepj"/>`,
		"fallback": "vscode-icons:folder-type-light-alpine-opened",
	});
}

export default Component;
