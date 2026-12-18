import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/s/szzywhvad.css';
import '../../css/j/jwtg9pbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><path class="szzywhvad"/><circle class="jwtg9pbtr"/></g>`,
		"fallback": "nodo:folder-tag",
	});
}

export default Component;
