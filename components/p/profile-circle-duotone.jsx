import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xf9j46vmb.css';
import '../../css/g/g1mw3gnny.css';
import '../../css/h/hjoo1ec2y.css';
import '../../css/p/pi0vd3w0g.css';
import '../../css/q/q0ed-q0nn.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xf9j46vmb"/><path class="g1mw3gnny"/><path class="hjoo1ec2y"/></g><path class="pi0vd3w0g"/><path class="q0ed-q0nn"/><path class="b84i6sbup"/></g>`,
		"fallback": "fmicon:profile-circle-duotone",
	});
}

export default Component;
