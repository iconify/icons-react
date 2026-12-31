import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x8g7lhk7z.css';
import '../../css/p/pv165b9hq.css';
import '../../css/g/gd8a1ibfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x8g7lhk7z"/><path class="pv165b9hq"/><path class="gd8a1ibfq"/></g>`,
		"fallback": "kubai-line:folder-symlink",
	});
}

export default Component;
