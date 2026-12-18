import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/x/xr6ufbc_g.css';
import '../../css/o/o7k9df2yn.css';
import '../../css/o/orsrlcbhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="xr6ufbc_g"/><path class="o7k9df2yn"/></g><path class="orsrlcbhg"/>`,
		"fallback": "pikaicons:gift-duo-solid",
	});
}

export default Component;
