import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v9-mh4qmj.css';
import '../../css/p/pv165b9hq.css';
import '../../css/g/gl773olsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v9-mh4qmj"/><path class="pv165b9hq"/><path class="gl773olsu"/></g>`,
		"fallback": "kubai-line:folder-minus",
	});
}

export default Component;
