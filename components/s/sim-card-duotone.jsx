import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_vnfsbta.css';
import '../../css/w/w5i79a2na.css';
import '../../css/m/mvm7r4bea.css';
import '../../css/b/be3e8z6fp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m_vnfsbta"/><path class="w5i79a2na"/><path class="m_vnfsbta"/><path class="mvm7r4bea"/><path class="be3e8z6fp"/></g>`,
		"fallback": "kineticons:sim-card-duotone",
	});
}

export default Component;
