import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/phb1hukoe.css';
import '../../css/i/iej7ewb-l.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';
import '../../css/w/w97cc63vc.css';
import '../../css/d/d4y4xhb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="phb1hukoe"/><path class="iej7ewb-l"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/><path class="w97cc63vc"/><path class="d4y4xhb5i"/></g>`,
		"fallback": "kineticons:layers-plus-filled",
	});
}

export default Component;
