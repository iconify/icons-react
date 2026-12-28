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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.oqe3u3beu {
  fill: var(--svg-color--fff, #fff);
  d: path("m17.5 7l-3-3v10h-8v3l3 3v-3h8zm-7-1h-4v4h4z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.wb_x2t8ct {
  fill: var(--svg-color--00ff24, #00ff24);
  d: path("M24 0H0v24h24z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="wb_x2t8ct"/><path class="oqe3u3beu"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:plr-background",
	});
}

export default Component;
