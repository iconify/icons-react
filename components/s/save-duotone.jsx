import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_zjykfeh.css';
import '../../css/a/arrlnhb0r.css';
import '../../css/k/kng8cebte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m_zjykfeh"/><path class="m_zjykfeh"/><path class="arrlnhb0r"/><path class="kng8cebte"/></g>`,
		"fallback": "kineticons:save-duotone",
	});
}

export default Component;
