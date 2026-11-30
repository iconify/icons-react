import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mc09prlqd.css';
import '../../css/m/mft1cfb0v.css';
import '../../css/u/uwgxuhbzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mc09prlqd"/><path class="mft1cfb0v"/><path class="uwgxuhbzf"/></g>`,
		"fallback": "kubai-line:user-cog",
	});
}

export default Component;
