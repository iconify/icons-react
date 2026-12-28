import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhcyn02em.css';
import '../../css/l/l8_qf1bod.css';
import '../../css/f/fbsiz1bro.css';
import '../../css/p/pjn9pvr6i.css';
import '../../css/p/psrhhwbdj.css';
import '../../css/r/rw3e9gbwf.css';
import '../../css/z/zz2i13bvn.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vhcyn02em"/><path class="l8_qf1bod"/><path class="fbsiz1bro"/><path class="pjn9pvr6i"/><path class="psrhhwbdj"/><path class="rw3e9gbwf"/><path class="zz2i13bvn"/>`,
		"fallback": "flag:sk-4x3",
	});
}

export default Component;
