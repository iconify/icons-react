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
		"content": `<style>.a_n5-gnhm {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lwsd3-bkt {
  fill: var(--svg-color--0b0bb7, #0b0bb7);
  d: path("M10.92 17.2c.5.5.9.93 1.31 1.35a1.6 1.6 0 0 1 .5 1.27a1.3 1.3 0 0 1-.84 1.18a1.3 1.3 0 0 1-1.49-.25q-2.06-2.05-4.11-4.13a1.37 1.37 0 0 1-.04-1.87a181 181 0 0 1 4.31-4.28a1.37 1.37 0 0 1 2.11.72a1.3 1.3 0 0 1-.28 1.39l-.72.76c-.36.39-.5.47-.76.7l.05.14h.45l8.73.04a4 4 0 0 1 .76.07a1.4 1.4 0 0 1 1.14 1.44a1.4 1.4 0 0 1-1.27 1.34q-2.03.06-4.07.06l-5.1.03z");
}

.qqsgq4w4m {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.vqcrzu1af {
  fill: var(--svg-color--0bb7b7, #0bb7b7);
  d: path("m24.2 29.9l-.36-.17a1.38 1.38 0 0 1-.44-2.17q.55-.62 1.12-1.2c.1-.1.2-.21.37-.42h-.7l-8.73-.07a1.6 1.6 0 0 1-1.22-.41a1.3 1.3 0 0 1-.42-1.42a1.5 1.5 0 0 1 1.28-1.02q2.92-.04 5.83-.05l3.34-.03l.6-.03l-.33-.38c-.41-.44-.86-.86-1.23-1.33a1.4 1.4 0 0 1 2.1-1.85q2 1.95 3.96 3.94a1.5 1.5 0 0 1 0 2.28q-1.83 1.89-3.72 3.73a6 6 0 0 1-.89.6Z");
}
</style><path class="qqsgq4w4m"/><path class="a_n5-gnhm"/><path class="vqcrzu1af"/><path class="lwsd3-bkt"/>`,
		"fallback": "vscode-icons:folder-type-e2e-opened",
	});
}

export default Component;
