import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjh7nkg-h.css';
import '../../css/l/lhd5fgb-p.css';
import '../../css/k/k6ygrzb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjh7nkg-h"/><path class="lhd5fgb-p"/><path class="k6ygrzb2m"/></g>`,
		"fallback": "biskit:wallet-2",
	});
}

export default Component;
