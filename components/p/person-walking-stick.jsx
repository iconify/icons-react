import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iuxcz9ser.css';
import '../../css/p/pq93lzbdp.css';
import '../../css/m/mwri_-bkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iuxcz9ser"/><path class="pq93lzbdp"/><circle class="mwri_-bkt"/></g>`,
		"fallback": "lucide:person-walking-stick",
	});
}

export default Component;
