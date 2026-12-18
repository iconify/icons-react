import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rptzglbte.css';
import '../../css/b/ba4vgpsul.css';
import '../../css/h/hm1rivb8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rptzglbte"/><path class="ba4vgpsul"/><path class="hm1rivb8w"/></g>`,
		"fallback": "biskit:chef-hat",
	});
}

export default Component;
