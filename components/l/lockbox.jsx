import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d207so45a.css';
import '../../css/v/vpfn77bie.css';
import '../../css/e/e1280ibfl.css';
import '../../css/h/hpgrqibxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="d207so45a"/><path class="vpfn77bie"/><circle class="e1280ibfl"/><path class="hpgrqibxj"/><line x1="14.25" x2="14.25" y1="15" y2="16.75"/></g>`,
		"fallback": "nodo:lockbox",
	});
}

export default Component;
