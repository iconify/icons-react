import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ozezo8bfp.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/v/v3ygruheu.css';
import '../../css/b/bv0xofb7c.css';
import '../../css/y/ymmvt1c4m.css';
import '../../css/f/f3g6d2zzo.css';
import '../../css/y/yiyi3xbzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ozezo8bfp"/><path class="apiw5qbyf"/><path class="apiw5qbyf"/><path class="v3ygruheu"/><path class="bv0xofb7c"/><path class="ymmvt1c4m"/><path class="f3g6d2zzo"/><path class="yiyi3xbzf"/></g>`,
		"fallback": "kineticons:database-backup-duotone",
	});
}

export default Component;
