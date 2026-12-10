import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hn_8mfart.css';
import '../../css/w/w8mi8_bya.css';
import '../../css/f/fc9q5-gwm.css';
import '../../css/z/zu_t_ob7y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hn_8mfart"/><circle class="w8mi8_bya"/><circle class="fc9q5-gwm"/><path class="zu_t_ob7y"/>`,
		"fallback": "flag:tr-1x1",
	});
}

export default Component;
