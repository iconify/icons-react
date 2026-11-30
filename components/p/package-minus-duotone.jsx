import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/spwy-pb1n.css';
import '../../css/q/qswgoe75v.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/z/z1c56nsek.css';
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
		"content": `<g class="dt0cm9dhy"><path class="spwy-pb1n"/><path class="qswgoe75v"/><path class="fqc6w8b5l"/><path class="z1c56nsek"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/></g>`,
		"fallback": "kineticons:package-minus-duotone",
	});
}

export default Component;
