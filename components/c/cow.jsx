import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/imc1yq73v.css';
import '../../css/f/fy2vm8bar.css';
import '../../css/x/x7e4bwbrb.css';
import '../../css/v/v4vrv0bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="imc1yq73v wm-k"/><path class="fy2vm8bar wm-a"/><path class="x7e4bwbrb"/><path class="v4vrv0bxf"/></g>`,
		"fallback": "withicons-bauhaus:cow",
	});
}

export default Component;
