import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.vu1ehsj6a {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1h3a1 1 0 0 1 1 1v3H3V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 2 0m.788 7q.001.02.02.024a.95.95 0 0 1 .752.86c.025.372-.103.395-.05.432a3 3 0 0 0-.143.234l.001.001A3 3 0 0 0 10 13v.906a10.1 10.1 0 0 0 1.82 5.783c.117.168.18.368.18.573V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10ZM12 13.889V13a1 1 0 0 1 1-1h2.667a1 1 0 0 1 .928.629l.889 2.222a1 1 0 0 1-.221 1.078l-.627.627l.808.808l.627-.627a1 1 0 0 1 1.078-.221l2.222.889a1 1 0 0 1 .629.928V21a1 1 0 0 1-1 1h-.889A8.11 8.11 0 0 1 12 13.889");
}
</style><path class="vu1ehsj6a"/>`,
		"fallback": "coolicons:calendar-phone-corner-fill-sharp",
	});
}

export default Component;
