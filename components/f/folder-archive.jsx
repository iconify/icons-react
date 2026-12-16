import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vrpvpbb7n.css';
import '../../css/f/f-h9zcr-c.css';
import '../../css/l/l1hbp3zfv.css';
import '../../css/t/tsow6bbam.css';
import '../../css/v/vuphhy0uj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="vrpvpbb7n"/><path class="f-h9zcr-c wm-shine"/><path class="l1hbp3zfv wm-k"/><path class="tsow6bbam wm-a"/><path class="vuphhy0uj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:folder-archive",
	});
}

export default Component;
