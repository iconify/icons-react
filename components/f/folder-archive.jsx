import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wwk95ebax.css';
import '../../css/m/m4-harbow.css';
import '../../css/v/v--39qgbw.css';
import '../../css/n/nn_6kmorh.css';
import '../../css/x/xd6ojco4u.css';
import '../../css/h/hyu9n4bfx.css';
import '../../css/t/t2q-wu2sy.css';
import '../../css/q/quqjaonkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow wwk95ebax"/><path class="m4-harbow wm-k"/><path class="v--39qgbw wm-k"/><path class="nn_6kmorh wm-k"/><path class="wm-k xd6ojco4u"/><path class="hyu9n4bfx wm-k"/><path class="t2q-wu2sy wm-shine"/><path class="quqjaonkx wm-a"/>`,
		"fallback": "withicons-pastel:folder-archive",
	});
}

export default Component;
