import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l38rpmbib.css';
import '../../css/f/f6iv6zd4w.css';
import '../../css/m/m_ma3dbzt.css';
import '../../css/v/vewn4yhnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l38rpmbib"/><path class="f6iv6zd4w"/><path class="m_ma3dbzt"/><path class="vewn4yhnq"/></g>`,
		"fallback": "kubai-line:broom-sparkles",
	});
}

export default Component;
