import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w64jq39kq.css';
import '../../css/t/tcjh-o4tt.css';
import '../../css/l/lyw5ijy4a.css';
import '../../css/a/aufz9ebwb.css';
import '../../css/e/ekpw9l83w.css';
import '../../css/a/abof6bbqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w64jq39kq"/><path class="tcjh-o4tt"/><path class="lyw5ijy4a"/></g><path class="aufz9ebwb"/><path class="ekpw9l83w"/><path class="abof6bbqq"/></g>`,
		"fallback": "fmicon:sms-star-duotone",
	});
}

export default Component;
