import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/ury7mjbix.css';
import '../../css/l/l6vejcc9t.css';
import '../../css/g/go_g5ir5y.css';
import '../../css/a/a3d0iebht.css';
import '../../css/y/y5ydkbbqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ury7mjbix wm-k"/><path class="l6vejcc9t wm-a"/><path class="go_g5ir5y wm-shadow"/><path class="a3d0iebht wm-k"/><path class="wm-a y5ydkbbqs"/></g>`,
		"fallback": "withicons:mithai-box-engrave",
	});
}

export default Component;
