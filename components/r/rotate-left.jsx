import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lceaqzwre.css';
import '../../css/d/drm7m_a1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lceaqzwre"/><path class="drm7m_a1k"/></g>`,
		"fallback": "biskit:rotate-left",
	});
}

export default Component;
