import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsrbknb0y.css';
import '../../css/b/bip3awd8k.css';
import '../../css/d/dn05cfbim.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsrbknb0y"/><path class="bip3awd8k"/><path class="dn05cfbim"/>`,
		"fallback": "flag:ba-4x3",
	});
}

export default Component;
