import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lxus8sy4e.css';
import '../../css/o/o3qdsdb0h.css';
import '../../css/q/qum4wcbev.css';
import '../../css/g/g9evikqbj.css';
import '../../css/j/jy63c4pvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lxus8sy4e"/><path class="o3qdsdb0h"/></g><path class="qum4wcbev"/><path class="g9evikqbj"/><path class="jy63c4pvm"/></g>`,
		"fallback": "fmicon:tether-usdt-duotone",
	});
}

export default Component;
