import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/knqt3co0x.css';
import '../../css/p/puz9n3kgj.css';
import '../../css/y/ymjiys3nd.css';
import '../../css/h/hsv-i7bpn.css';
import '../../css/r/rcq_i7b1e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="knqt3co0x"/><path class="puz9n3kgj"/><path class="ymjiys3nd"/><circle class="hsv-i7bpn"/><path class="rcq_i7b1e"/>`,
		"fallback": "flag:kp-1x1",
	});
}

export default Component;
