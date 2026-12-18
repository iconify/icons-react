import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpy8gbn1u.css';
import '../../css/g/gwb16abyw.css';
import '../../css/v/vpoqw4b9b.css';
import '../../css/i/ie8q67rcu.css';
import '../../css/j/jm3cvyb9p.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hpy8gbn1u"/><path class="gwb16abyw"/><path class="vpoqw4b9b"/><path class="ie8q67rcu"/><path class="jm3cvyb9p"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:safe-3",
	});
}

export default Component;
