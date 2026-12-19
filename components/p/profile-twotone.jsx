import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/di2gobcxa.css';
import '../../css/p/plvhddc2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="di2gobcxa"/><path class="plvhddc2j"/></g>`,
		"fallback": "fmicon:profile-twotone",
	});
}

export default Component;
