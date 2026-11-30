import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ybfr2pbaf.css';
import '../../css/q/qswgoe75v.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';
import '../../css/m/mpi9ywcgj.css';
import '../../css/s/s5cfbccbg.css';
import '../../css/m/mmdc0tboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ybfr2pbaf"/><path class="qswgoe75v"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/><path class="mpi9ywcgj"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/></g>`,
		"fallback": "kineticons:package-plus-duotone",
	});
}

export default Component;
