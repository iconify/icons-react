import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/s/s-ldo-0wf.css';
import '../../css/p/pwb3vebzs.css';
import '../../css/x/xbbltbbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="s-ldo-0wf"/><path class="pwb3vebzs"/><path class="xbbltbbfa"/></g>`,
		"fallback": "biskit:document-holder-favorite",
	});
}

export default Component;
