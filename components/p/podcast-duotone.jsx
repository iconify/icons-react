import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/i/ilzeekbik.css';
import '../../css/v/vum03pb-s.css';
import '../../css/i/i3zrusb8y.css';
import '../../css/q/qle1ylb2z.css';
import '../../css/w/wtnr1t2-w.css';
import '../../css/r/rzc1dqbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ffs26fbkv"/><path class="ilzeekbik"/><path class="vum03pb-s"/><path class="i3zrusb8y"/><path class="qle1ylb2z"/><path class="wtnr1t2-w"/><path class="rzc1dqbwc"/></g>`,
		"fallback": "kineticons:podcast-duotone",
	});
}

export default Component;
