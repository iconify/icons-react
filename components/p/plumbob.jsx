import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6ie-nb2j.css';
import '../../css/d/dwhitxbla.css';
import '../../css/e/en9lv2b3k.css';
import '../../css/c/cjzt2yblc.css';
import '../../css/r/rbq4-__vn.css';
import '../../css/p/pc42xbcwf.css';
import '../../css/v/vtrgyxbac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6ie-nb2j wm-shadow"/><path class="dwhitxbla wm-k"/><path class="en9lv2b3k wm-k"/><path class="cjzt2yblc wm-k"/><path class="rbq4-__vn wm-k"/><path class="pc42xbcwf wm-shine"/><path class="vtrgyxbac wm-deco"/>`,
		"fallback": "withicons-pastel:plumbob",
	});
}

export default Component;
