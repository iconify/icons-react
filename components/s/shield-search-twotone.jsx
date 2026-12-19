import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fnn2ncb7l.css';
import '../../css/i/i05n87bze.css';
import '../../css/x/xd6p6l3xp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fnn2ncb7l"/><path class="i05n87bze"/><path class="xd6p6l3xp"/></g>`,
		"fallback": "fmicon:shield-search-twotone",
	});
}

export default Component;
