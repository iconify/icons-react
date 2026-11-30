import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kecvdoban.css';
import '../../css/p/pu_9kfu1u.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/o/ogms7d75c.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kecvdoban"/><path class="pu_9kfu1u"/><path class="vzs3zzbns"/><path class="ogms7d75c"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/></g>`,
		"fallback": "kineticons:credit-card-plus-duotone",
	});
}

export default Component;
