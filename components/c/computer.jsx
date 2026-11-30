import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kl9vv3e1t.css';
import '../../css/o/oz62puhki.css';
import '../../css/v/vh0domalz.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/i/ia12iv2-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kl9vv3e1t"/><path class="oz62puhki"/><path class="vh0domalz"/><path class="asi6h5wiw"/><path class="ia12iv2-j"/></g>`,
		"fallback": "kineticons:computer",
	});
}

export default Component;
