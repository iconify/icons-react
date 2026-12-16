import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fp5cxmk5x.css';
import '../../css/w/wzrx-u1eb.css';
import '../../css/u/umwoyg3em.css';
import '../../css/x/x8cxki5ow.css';
import '../../css/g/gzeereevl.css';
import '../../css/k/kn6ik1w-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="fp5cxmk5x wm-shadow"/><path class="wzrx-u1eb"/><path class="umwoyg3em"/><path class="x8cxki5ow"/><path class="gzeereevl wm-shine"/><path class="kn6ik1w-e wm-deco"/></g>`,
		"fallback": "withicons-sticker:shoe",
	});
}

export default Component;
