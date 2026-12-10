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
		"content": `<style>.m_pk2c_fl {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m-10 3a.5.5 0 0 1 0 1H4.96c.842 1.155 1.773 2.166 2.93 2.889c.99.62 2.166 1.039 3.623 1.146q.23.54.55 1.026c-1.891-.032-3.42-.523-4.703-1.325c-1.135-.71-2.056-1.65-2.86-2.684V19a.5.5 0 0 1-1 0v-3.5A.5.5 0 0 1 4 15zm12.354.146a.5.5 0 0 0-.707 0L17.5 16.793l-1.646-1.646a.5.5 0 1 0-.707.707l1.646 1.646l-1.646 1.646a.5.5 0 1 0 .707.707l1.646-1.646l1.646 1.646a.5.5 0 1 0 .707-.707L18.208 17.5l1.646-1.646a.5.5 0 0 0 0-.707M12 3c3.03 0 5.549 1.582 7.5 3.98V4.5a.5.5 0 0 1 1 0v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1 0-1h3.028C17.158 5.532 14.79 4 12 4c-4.687 0-8 3.738-8 8.5a.5.5 0 0 1-1 0C3 7.262 6.687 3 12 3");
}
</style><path class="m_pk2c_fl"/>`,
		"fallback": "fluent:arrow-sync-horizontal-dismiss-24-light",
	});
}

export default Component;
