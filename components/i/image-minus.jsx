import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jlsoduhdu.css';
import '../../css/w/wpf8cboio.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/b/by1dqpbds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jlsoduhdu"/><path class="wpf8cboio"/><path class="tgic7sbbo"/><path class="by1dqpbds"/></g>`,
		"fallback": "kubai-line:image-minus",
	});
}

export default Component;
